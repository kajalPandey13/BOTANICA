# ============================================================
# FILE: backend/services/image_validator.py
#
# PURPOSE: Multi-layer image validation BEFORE disease prediction.
#   Rejects non-plant images (animals, objects, blank/blurry/dark)
#   using pure numpy analysis — no extra ML model needed.
#
# VALIDATION LAYERS (runs in order):
#   1. File integrity  — can the file be opened as an image?
#   2. Dimensions      — minimum 50×50 pixels
#   3. Uniformity      — reject blank / solid-color images
#   4. Brightness      — reject too-dark or too-bright images
#   5. Blurriness      — reject heavily blurred photos
#   6. Green content   — HSV green-pixel percentage check
#   7. Edge density    — reject images with no natural edges
# ============================================================

import numpy as np
from PIL import Image


# ──────────────────── Configuration ────────────────────
MIN_WIDTH = 50
MIN_HEIGHT = 50
MIN_VARIANCE = 15.0           # Std-dev below this → "blank"
BRIGHTNESS_LOW = 30.0         # Mean pixel value below this → "too dark"
BRIGHTNESS_HIGH = 240.0       # Mean pixel value above this → "too bright"
BLUR_THRESHOLD = 50.0         # Laplacian variance below this → "blurry"
GREEN_THRESHOLD_PCT = 3.0     # Minimum % of green pixels to accept
EDGE_DENSITY_THRESHOLD = 1.0  # Minimum % of edge pixels

# HSV ranges for "plant green" (0-179 hue scale, OpenCV convention)
H_LOW, H_HIGH = 25, 95
S_LOW = 25
V_LOW = 30


# ──────────────────── Helper: RGB → HSV ────────────────────
def _rgb_to_hsv_array(rgb_array):
    """
    Convert an RGB numpy array (H, W, 3) with values 0-255
    to HSV array with H in [0, 179], S in [0, 255], V in [0, 255].
    Mimics OpenCV's BGR2HSV convention without requiring OpenCV.
    """
    rgb_float = rgb_array.astype(np.float32) / 255.0
    r, g, b = rgb_float[..., 0], rgb_float[..., 1], rgb_float[..., 2]

    cmax = np.maximum(np.maximum(r, g), b)
    cmin = np.minimum(np.minimum(r, g), b)
    diff = cmax - cmin

    # Hue calculation
    hue = np.zeros_like(cmax)
    mask_r = (cmax == r) & (diff > 0)
    hue[mask_r] = (60 * ((g[mask_r] - b[mask_r]) / diff[mask_r]) + 360) % 360
    mask_g = (cmax == g) & (diff > 0)
    hue[mask_g] = (60 * ((b[mask_g] - r[mask_g]) / diff[mask_g]) + 120) % 360
    mask_b = (cmax == b) & (diff > 0)
    hue[mask_b] = (60 * ((r[mask_b] - g[mask_b]) / diff[mask_b]) + 240) % 360

    hue = (hue / 2.0).astype(np.uint8)  # 0-360 → 0-179

    sat = np.zeros_like(cmax)
    nonzero = cmax > 0
    sat[nonzero] = (diff[nonzero] / cmax[nonzero]) * 255
    sat = sat.astype(np.uint8)

    val = (cmax * 255).astype(np.uint8)

    return np.stack([hue, sat, val], axis=-1)


# ──────────────────── Helper: RGB → Grayscale ────────────────────
def _to_grayscale(rgb_array):
    """Convert RGB array to grayscale using luminance weights."""
    return (
        0.2989 * rgb_array[..., 0]
        + 0.5870 * rgb_array[..., 1]
        + 0.1140 * rgb_array[..., 2]
    ).astype(np.float32)


# ──────────────────── Individual Checks ────────────────────

def _check_dimensions(img):
    """Check minimum image dimensions."""
    width, height = img.size
    if width < MIN_WIDTH or height < MIN_HEIGHT:
        return {
            "passed": False,
            "message": f"Image is too small ({width}×{height}). Minimum is {MIN_WIDTH}×{MIN_HEIGHT} pixels."
        }
    return {
        "passed": True,
        "message": f"Image dimensions OK ({width}×{height})."
    }


def _check_uniformity(img_array):
    """Reject blank / solid-color images via standard deviation."""
    pixel_std = float(np.std(img_array.astype(np.float32)))
    if pixel_std < MIN_VARIANCE:
        return {
            "passed": False,
            "message": "Image appears blank or a solid color."
        }
    return {
        "passed": True,
        "message": f"Image has enough visual detail (std={pixel_std:.1f})."
    }


def _check_brightness(gray):
    """Reject images that are too dark or too bright."""
    mean_val = float(np.mean(gray))
    if mean_val < BRIGHTNESS_LOW:
        return {
            "passed": False,
            "message": f"Image is too dark (brightness={mean_val:.0f}/255). Please use better lighting."
        }
    if mean_val > BRIGHTNESS_HIGH:
        return {
            "passed": False,
            "message": f"Image is too bright/overexposed (brightness={mean_val:.0f}/255)."
        }
    return {
        "passed": True,
        "message": f"Image brightness is acceptable ({mean_val:.0f}/255)."
    }


def _check_blurriness(gray):
    """
    Detect blurry images using Laplacian variance.
    Uses a pure-numpy 3×3 Laplacian kernel convolution.
    Low variance = blurry.
    """
    # Laplacian kernel
    kernel = np.array([[0, 1, 0],
                       [1, -4, 1],
                       [0, 1, 0]], dtype=np.float32)

    # Manual 2D convolution (pad → slide kernel)
    h, w = gray.shape
    padded = np.pad(gray, 1, mode='reflect')
    laplacian = np.zeros_like(gray)

    for i in range(3):
        for j in range(3):
            laplacian += kernel[i, j] * padded[i:i + h, j:j + w]

    variance = float(np.var(laplacian))
    if variance < BLUR_THRESHOLD:
        return {
            "passed": False,
            "message": f"Image appears blurry (sharpness={variance:.0f}). Please upload a clearer photo."
        }
    return {
        "passed": True,
        "message": f"Image sharpness is acceptable ({variance:.0f})."
    }


def _check_green_content(img_array):
    """Check percentage of green (plant-like) pixels using HSV analysis."""
    hsv_array = _rgb_to_hsv_array(img_array)

    h_channel = hsv_array[..., 0]
    s_channel = hsv_array[..., 1]
    v_channel = hsv_array[..., 2]

    green_mask = (
        (h_channel >= H_LOW)
        & (h_channel <= H_HIGH)
        & (s_channel >= S_LOW)
        & (v_channel >= V_LOW)
    )

    total_pixels = h_channel.size
    green_pixels = int(np.sum(green_mask))
    green_pct = (green_pixels / total_pixels) * 100

    if green_pct < GREEN_THRESHOLD_PCT:
        return {
            "passed": False,
            "message": (
                f"No plant leaf detected (green content: {green_pct:.1f}%). "
                "Please upload a photo of a plant leaf or crop."
            )
        }
    return {
        "passed": True,
        "message": f"Plant content detected ({green_pct:.1f}% green pixels)."
    }


def _check_edge_density(gray):
    """
    Check edge density using Sobel-like gradients.
    Natural leaf images have moderate-to-high edge density.
    Very low edge density may indicate non-leaf or artificial images.
    """
    # Compute gradients in X and Y
    gy = np.diff(gray, axis=0)  # vertical gradient
    gx = np.diff(gray, axis=1)  # horizontal gradient

    # Use min dimensions for magnitude map
    min_h = min(gy.shape[0], gx.shape[0])
    min_w = min(gy.shape[1], gx.shape[1])

    magnitude = np.sqrt(
        gy[:min_h, :min_w] ** 2 + gx[:min_h, :min_w] ** 2
    )

    # Threshold: pixel is an "edge" if gradient magnitude > 15
    edge_count = int(np.sum(magnitude > 15))
    total = magnitude.size
    edge_pct = (edge_count / total) * 100 if total > 0 else 0

    if edge_pct < EDGE_DENSITY_THRESHOLD:
        return {
            "passed": False,
            "message": f"Image has very few edges/details ({edge_pct:.1f}%). It may not be a real plant photo."
        }
    return {
        "passed": True,
        "message": f"Edge detail is sufficient ({edge_pct:.1f}%)."
    }


# ──────────────────── Main Validation Entry Point ────────────────────

def validate_image(file_path):
    """
    Validate whether the uploaded image likely contains a plant leaf.

    Args:
        file_path (str): Path to the uploaded image file.

    Returns:
        dict: {
            "valid": bool,
            "reason": str,           # Human-readable summary
            "checks": {              # Granular per-check results
                "dimensions":   { "passed": bool, "message": str },
                "uniformity":   { "passed": bool, "message": str },
                "brightness":   { "passed": bool, "message": str },
                "blurriness":   { "passed": bool, "message": str },
                "green_content": { "passed": bool, "message": str },
                "edge_density": { "passed": bool, "message": str },
            }
        }
    """
    checks = {}

    # ── Step 0: Can we open the file at all? ──
    try:
        img = Image.open(file_path).convert("RGB")
    except Exception as e:
        return {
            "valid": False,
            "reason": f"Cannot open image file: {str(e)}",
            "checks": {
                "file_integrity": {
                    "passed": False,
                    "message": f"File is corrupted or not a valid image: {str(e)}"
                }
            }
        }

    # ── Step 1: Dimensions ──
    checks["dimensions"] = _check_dimensions(img)
    if not checks["dimensions"]["passed"]:
        return {
            "valid": False,
            "reason": checks["dimensions"]["message"],
            "checks": checks
        }

    # Convert to numpy arrays (done once, reused)
    img_array = np.array(img)
    gray = _to_grayscale(img_array)

    # ── Step 2: Uniformity (blank image) ──
    checks["uniformity"] = _check_uniformity(img_array)
    if not checks["uniformity"]["passed"]:
        return {
            "valid": False,
            "reason": checks["uniformity"]["message"],
            "checks": checks
        }

    # ── Step 3: Brightness ──
    checks["brightness"] = _check_brightness(gray)
    if not checks["brightness"]["passed"]:
        return {
            "valid": False,
            "reason": checks["brightness"]["message"],
            "checks": checks
        }

    # ── Step 4: Blurriness ──
    checks["blurriness"] = _check_blurriness(gray)
    if not checks["blurriness"]["passed"]:
        return {
            "valid": False,
            "reason": checks["blurriness"]["message"],
            "checks": checks
        }

    # ── Step 5: Green content (plant detection) ──
    checks["green_content"] = _check_green_content(img_array)
    if not checks["green_content"]["passed"]:
        return {
            "valid": False,
            "reason": checks["green_content"]["message"],
            "checks": checks
        }

    # ── Step 6: Edge density ──
    checks["edge_density"] = _check_edge_density(gray)
    if not checks["edge_density"]["passed"]:
        return {
            "valid": False,
            "reason": checks["edge_density"]["message"],
            "checks": checks
        }

    # ── All checks passed ──
    return {
        "valid": True,
        "reason": "Image validation passed — plant leaf detected.",
        "checks": checks
    }

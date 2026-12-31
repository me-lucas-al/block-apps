resource "aws_s3_bucket" "profile_photos" {
  bucket = "${var.name_prefix}-profile-photos"
  tags   = var.tags
}

resource "aws_s3_bucket_public_access_block" "profile_photos" {
  bucket = aws_s3_bucket.profile_photos.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_server_side_encryption_configuration" "profile_photos" {
  bucket = aws_s3_bucket.profile_photos.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

resource "aws_s3_bucket_cors_configuration" "profile_photos" {
  bucket = aws_s3_bucket.profile_photos.id

  cors_rule {
    allowed_headers = ["Content-Type"]
    allowed_methods = ["GET", "HEAD", "PUT"]
    allowed_origins = length(var.allowed_origins) > 0 ? var.allowed_origins : ["*"]
    max_age_seconds = 3600
  }
}

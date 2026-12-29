resource "aws_acm_certificate" "host" {
  domain_name       = var.domain_name
  validation_method = "DNS"

  lifecycle {
    create_before_destroy = true
  }
}

locals {
  validation = one(aws_acm_certificate.host.domain_validation_options)
}

resource "cloudflare_dns_record" "validation" {
  zone_id = var.cloudflare_zone_id
  name    = trimsuffix(local.validation.resource_record_name, ".")
  type    = local.validation.resource_record_type
  content = trimsuffix(local.validation.resource_record_value, ".")
  ttl     = 60
  proxied = false
}

resource "aws_acm_certificate_validation" "host" {
  certificate_arn         = aws_acm_certificate.host.arn
  validation_record_fqdns = [local.validation.resource_record_name]

  depends_on = [cloudflare_dns_record.validation]
}

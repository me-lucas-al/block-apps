module "api_certificate" {
  source = "../../modules/certificate"

  domain_name        = local.api_host
  cloudflare_zone_id = var.cloudflare_zone_id
}

module "admin_certificate" {
  source = "../../modules/certificate"

  providers = {
    aws        = aws.us_east_1
    cloudflare = cloudflare
  }

  domain_name        = local.admin_host
  cloudflare_zone_id = var.cloudflare_zone_id
}

module "site_certificate" {
  source = "../../modules/certificate"

  providers = {
    aws        = aws.us_east_1
    cloudflare = cloudflare
  }

  domain_name        = local.site_host
  cloudflare_zone_id = var.cloudflare_zone_id
}

module "auth_certificate" {
  source = "../../modules/certificate"

  providers = {
    aws        = aws.us_east_1
    cloudflare = cloudflare
  }

  domain_name        = local.auth_host
  cloudflare_zone_id = var.cloudflare_zone_id
}

module "email" {
  source = "../../modules/email"

  sending_domain     = local.site_host
  cloudflare_zone_id = var.cloudflare_zone_id
}

resource "cloudflare_dns_record" "api" {
  zone_id = var.cloudflare_zone_id
  name    = local.api_host
  type    = "CNAME"
  content = module.api.custom_domain_target
  ttl     = 300
  proxied = false
}

resource "cloudflare_dns_record" "admin" {
  zone_id = var.cloudflare_zone_id
  name    = local.admin_host
  type    = "CNAME"
  content = module.admin_site.distribution_domain_name
  ttl     = 300
  proxied = false
}

resource "cloudflare_dns_record" "site" {
  zone_id = var.cloudflare_zone_id
  name    = local.site_host
  type    = "CNAME"
  content = module.web_site.distribution_domain_name
  ttl     = 300
  proxied = false
}

resource "cloudflare_dns_record" "auth" {
  zone_id = var.cloudflare_zone_id
  name    = local.auth_host
  type    = "CNAME"
  content = module.auth.hosted_login_cloudfront_distribution
  ttl     = 300
  proxied = false
}

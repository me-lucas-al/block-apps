locals {
  name_prefix = "block-apps-${var.environment_name}"

  web_site_origins = [module.web_site.site_url, "http://localhost:5174"]

  tags = {
    Project     = "block-apps"
    Environment = var.environment_name
    ManagedBy   = "terraform"
  }
}

module "data" {
  source = "../../modules/data"

  name_prefix         = local.name_prefix
  deletion_protection = var.protect_from_deletion
}

module "auth" {
  source = "../../modules/auth"

  name_prefix           = local.name_prefix
  lambda_zip_path       = var.lambda_zip_path
  deletion_protection   = var.protect_from_deletion
  allow_self_signup     = var.allow_self_signup
  hosted_domain_prefix  = var.hosted_domain_prefix
  google_client_id      = var.google_client_id
  google_client_secret  = var.google_client_secret
  initial_admin_email   = var.initial_admin_email
  ses_identity_arn      = var.ses_identity_arn
  ses_from_address      = var.ses_from_address
  extension_ids         = var.extension_ids
  firefox_redirect_urls = var.firefox_redirect_urls
  web_site_origins      = local.web_site_origins
  send_branded_emails   = var.ses_identity_arn != ""
  public_site_url       = module.web_site.site_url
}

module "api" {
  source = "../../modules/api"

  name_prefix           = local.name_prefix
  lambda_zip_path       = var.lambda_zip_path
  table_name            = module.data.table_name
  table_arn             = module.data.table_arn
  due_changes_index_arn = module.data.due_changes_index_arn
  user_pool_id          = module.auth.user_pool_id
  user_pool_arn         = module.auth.user_pool_arn
  admin_client_id       = module.auth.admin_web_client_id
  admin_group_name      = module.auth.admin_group_name
  user_group_name       = module.auth.user_group_name
  issuer_url            = module.auth.issuer_url
  client_ids            = module.auth.client_ids
  allowed_origins       = concat(var.allowed_origins, [module.admin_site.site_url], local.web_site_origins)
  admin_require_mfa     = var.admin_require_mfa
  max_rules_per_user    = var.max_rules_per_user
  dns_host              = var.dns_host
  dns_upstream_url      = var.dns_upstream_url
  budget_limit_usd      = var.budget_limit_usd
  budget_alert_email    = var.budget_alert_email
  alarm_email           = var.alarm_email
}

module "admin_site" {
  source = "../../modules/static_site"

  site_name                  = "admin"
  origin_access_control_name = "${local.name_prefix}-site-oac"
  name_prefix                = local.name_prefix
  aws_region                 = var.aws_region
  hosted_login_domain        = "${var.hosted_domain_prefix}.auth.${var.aws_region}.amazoncognito.com"
  tags                       = local.tags
}

module "web_site" {
  source = "../../modules/static_site"

  site_name           = "web"
  name_prefix         = local.name_prefix
  aws_region          = var.aws_region
  hosted_login_domain = "${var.hosted_domain_prefix}.auth.${var.aws_region}.amazoncognito.com"
  tags                = local.tags
}

module "data" {
  source = "../../modules/data"

  name_prefix         = local.name_prefix
  deletion_protection = true
}

module "auth" {
  source = "../../modules/auth"

  name_prefix           = local.name_prefix
  lambda_zip_path       = var.lambda_zip_path
  deletion_protection   = true
  allow_self_signup     = true
  hosted_domain_prefix  = var.hosted_domain_prefix
  google_client_id      = var.google_client_id
  google_client_secret  = var.google_client_secret
  initial_admin_email   = var.initial_admin_email
  ses_identity_arn      = var.send_email_with_ses ? module.email.identity_arn : ""
  ses_from_address      = var.send_email_with_ses ? "Block Apps <nao-responda@${local.site_host}>" : ""
  extension_ids         = var.extension_ids
  firefox_redirect_urls = var.firefox_redirect_urls
  web_site_origins      = ["https://${local.site_host}"]
  send_branded_emails   = var.send_email_with_ses
  public_site_url       = "https://${local.site_host}"

  custom_domain = {
    host            = local.auth_host
    certificate_arn = module.auth_certificate.certificate_arn
  }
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
  allowed_origins       = ["https://${local.admin_host}", "https://${local.site_host}"]
  budget_limit_usd      = var.budget_limit_usd
  budget_alert_email    = var.alarm_email
  alarm_email           = var.alarm_email

  custom_domain = {
    host            = local.api_host
    certificate_arn = module.api_certificate.certificate_arn
  }
}

module "admin_site" {
  source = "../../modules/static_site"

  site_name                  = "admin"
  origin_access_control_name = "${local.name_prefix}-site-oac"
  name_prefix                = local.name_prefix
  aws_region                 = var.aws_region
  api_connect_src            = "https://${local.api_host}"
  hosted_login_domain        = local.auth_host
  tags                       = local.tags

  custom_domain = {
    host            = local.admin_host
    certificate_arn = module.admin_certificate.certificate_arn
  }
}

module "web_site" {
  source = "../../modules/static_site"

  site_name           = "web"
  name_prefix         = local.name_prefix
  aws_region          = var.aws_region
  api_connect_src     = "https://${local.api_host}"
  hosted_login_domain = local.auth_host
  tags                = local.tags

  custom_domain = {
    host            = local.site_host
    certificate_arn = module.site_certificate.certificate_arn
  }
}

locals {
  branded_emails_enabled = var.lambda_zip_path != "" && var.send_branded_emails
}

module "custom_message_function" {
  count  = local.branded_emails_enabled ? 1 : 0
  source = "../lambda_function"

  name                   = "${var.name_prefix}-custom-message"
  handler                = "index.customMessageHandler"
  zip_path               = var.lambda_zip_path
  memory_mb              = 256
  log_retention_days     = 14
  has_permissions_policy = false
  environment            = { SITE_URL = var.public_site_url }
  tags                   = var.tags
}

resource "aws_lambda_permission" "cognito_custom_message" {
  count          = local.branded_emails_enabled ? 1 : 0
  statement_id   = "AllowCognitoInvokeCustomMessage"
  action         = "lambda:InvokeFunction"
  function_name  = module.custom_message_function[0].function_name
  principal      = "cognito-idp.amazonaws.com"
  source_account = data.aws_caller_identity.current.account_id
  source_arn     = "arn:aws:cognito-idp:${data.aws_region.current.region}:${data.aws_caller_identity.current.account_id}:userpool/*"
}

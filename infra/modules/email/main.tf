data "aws_caller_identity" "current" {}

data "aws_region" "current" {}

resource "aws_ses_domain_identity" "sending_domain" {
  domain = var.sending_domain
}

resource "aws_ses_domain_dkim" "sending_domain" {
  domain = aws_ses_domain_identity.sending_domain.domain
}

resource "aws_ses_domain_mail_from" "bounces" {
  domain                 = aws_ses_domain_identity.sending_domain.domain
  mail_from_domain       = local.bounce_domain
  behavior_on_mx_failure = "UseDefaultValue"
}

data "aws_iam_policy_document" "cognito_sends_email" {
  statement {
    sid       = "AllowUserPoolsOfThisAccountToSend"
    effect    = "Allow"
    actions   = ["ses:SendEmail", "ses:SendRawEmail"]
    resources = [aws_ses_domain_identity.sending_domain.arn]

    principals {
      type        = "Service"
      identifiers = ["email.cognito-idp.amazonaws.com"]
    }

    condition {
      test     = "StringEquals"
      variable = "aws:SourceAccount"
      values   = [data.aws_caller_identity.current.account_id]
    }

    condition {
      test     = "ArnLike"
      variable = "aws:SourceArn"
      values   = ["arn:aws:cognito-idp:${data.aws_region.current.region}:${data.aws_caller_identity.current.account_id}:userpool/*"]
    }
  }
}

resource "aws_ses_identity_policy" "cognito_sends_email" {
  identity = aws_ses_domain_identity.sending_domain.arn
  name     = "cognito-sends-email"
  policy   = data.aws_iam_policy_document.cognito_sends_email.json
}

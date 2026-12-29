data "aws_caller_identity" "current" {}

locals {
  account_id  = data.aws_caller_identity.current.account_id
  name_prefix = "block-apps-production"
}

resource "aws_iam_openid_connect_provider" "github" {
  url            = "https://token.actions.githubusercontent.com"
  client_id_list = ["sts.amazonaws.com"]
}

data "aws_iam_policy_document" "release_trust" {
  statement {
    sid     = "ProductionEnvironmentOfThisRepository"
    effect  = "Allow"
    actions = ["sts:AssumeRoleWithWebIdentity"]

    principals {
      type        = "Federated"
      identifiers = [aws_iam_openid_connect_provider.github.arn]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:sub"
      values   = ["${var.github_subject_prefix}:environment:production"]
    }
  }
}

resource "aws_iam_role" "release" {
  name               = "block-apps-github-release"
  assume_role_policy = data.aws_iam_policy_document.release_trust.json
}

resource "aws_iam_role_policy" "named_resources" {
  name   = "named-resources"
  role   = aws_iam_role.release.id
  policy = data.aws_iam_policy_document.named_resources.json
}

resource "aws_iam_role_policy" "function_roles" {
  name   = "function-roles"
  role   = aws_iam_role.release.id
  policy = data.aws_iam_policy_document.function_roles.json
}

resource "aws_iam_role_policy" "shared_services" {
  name   = "shared-services"
  role   = aws_iam_role.release.id
  policy = data.aws_iam_policy_document.shared_services.json
}

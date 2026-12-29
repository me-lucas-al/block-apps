data "aws_iam_policy_document" "shared_services" {
  statement {
    sid    = "ServicesWithGeneratedIdentifiers"
    effect = "Allow"
    actions = [
      "acm:*",
      "apigateway:*",
      "cognito-idp:*",
      "ses:*",
    ]
    resources = ["*"]

    condition {
      test     = "StringEquals"
      variable = "aws:RequestedRegion"
      values   = [var.aws_region, "us-east-1"]
    }
  }

  statement {
    sid    = "ProductionBudget"
    effect = "Allow"
    actions = [
      "budgets:ListTagsForResource",
      "budgets:ModifyBudget",
      "budgets:TagResource",
      "budgets:UntagResource",
      "budgets:ViewBudget",
    ]
    resources = ["arn:aws:budgets::${local.account_id}:budget/${local.name_prefix}-*"]
  }

  statement {
    sid       = "CloudFrontHasNoRegion"
    effect    = "Allow"
    actions   = ["cloudfront:*"]
    resources = ["*"]
  }

  statement {
    sid    = "AccountWideReadsAndLogDelivery"
    effect = "Allow"
    actions = [
      "cloudwatch:DescribeAlarms",
      "lambda:GetEventSourceMapping",
      "logs:CreateLogDelivery",
      "logs:DeleteLogDelivery",
      "logs:DescribeLogGroups",
      "logs:DescribeResourcePolicies",
      "logs:GetLogDelivery",
      "logs:ListLogDeliveries",
      "logs:PutResourcePolicy",
      "logs:UpdateLogDelivery",
      "sns:GetSubscriptionAttributes",
      "sns:Unsubscribe",
    ]
    resources = ["*"]
  }
}

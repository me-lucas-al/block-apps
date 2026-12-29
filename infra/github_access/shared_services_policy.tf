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
    sid    = "GlobalServices"
    effect = "Allow"
    actions = [
      "budgets:ModifyBudget",
      "budgets:ViewBudget",
      "budgets:ListTagsForResource",
      "budgets:TagResource",
      "budgets:UntagResource",
      "cloudfront:*",
    ]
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

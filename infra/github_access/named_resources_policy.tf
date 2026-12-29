data "aws_iam_policy_document" "named_resources" {
  statement {
    sid    = "ProductionResourcesByName"
    effect = "Allow"
    actions = [
      "cloudwatch:*",
      "dynamodb:*",
      "lambda:*",
      "logs:*",
      "s3:*",
      "scheduler:*",
      "sns:*",
    ]
    resources = [
      "arn:aws:cloudwatch:${var.aws_region}:${local.account_id}:alarm:${local.name_prefix}-*",
      "arn:aws:dynamodb:${var.aws_region}:${local.account_id}:table/${local.name_prefix}-*",
      "arn:aws:lambda:${var.aws_region}:${local.account_id}:function:${local.name_prefix}-*",
      "arn:aws:logs:${var.aws_region}:${local.account_id}:log-group:/aws/apigateway/${local.name_prefix}-*",
      "arn:aws:logs:${var.aws_region}:${local.account_id}:log-group:/aws/lambda/${local.name_prefix}-*",
      "arn:aws:s3:::${local.name_prefix}-*",
      "arn:aws:scheduler:${var.aws_region}:${local.account_id}:schedule/default/${local.name_prefix}-*",
      "arn:aws:sns:${var.aws_region}:${local.account_id}:${local.name_prefix}-*",
    ]
  }

  statement {
    sid       = "ListStateBucket"
    effect    = "Allow"
    actions   = ["s3:ListBucket"]
    resources = ["arn:aws:s3:::${var.state_bucket_name}"]
  }

  statement {
    sid       = "ProductionStateAndLock"
    effect    = "Allow"
    actions   = ["s3:GetObject", "s3:PutObject", "s3:DeleteObject"]
    resources = ["arn:aws:s3:::${var.state_bucket_name}/block-apps/production/*"]
  }
}

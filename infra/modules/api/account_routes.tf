resource "aws_apigatewayv2_integration" "account_function" {
  api_id                 = aws_apigatewayv2_api.main.id
  integration_type       = "AWS_PROXY"
  integration_method     = "POST"
  integration_uri        = module.account_function.invoke_arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_route" "delete_account" {
  api_id             = aws_apigatewayv2_api.main.id
  route_key          = "DELETE /account"
  target             = "integrations/${aws_apigatewayv2_integration.account_function.id}"
  authorization_type = "JWT"
  authorizer_id      = aws_apigatewayv2_authorizer.cognito.id
}

resource "aws_apigatewayv2_route" "deleted_account" {
  api_id             = aws_apigatewayv2_api.main.id
  route_key          = "GET /deleted-accounts/{userId}"
  target             = "integrations/${aws_apigatewayv2_integration.account_function.id}"
  authorization_type = "NONE"
}

resource "aws_lambda_permission" "gateway_invokes_account_deletion" {
  statement_id  = "AllowAccountDeletion"
  action        = "lambda:InvokeFunction"
  function_name = module.account_function.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.main.execution_arn}/*/*/account"
}

resource "aws_lambda_permission" "gateway_invokes_deletion_check" {
  statement_id  = "AllowDeletionCheck"
  action        = "lambda:InvokeFunction"
  function_name = module.account_function.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.main.execution_arn}/*/*/deleted-accounts/*"
}

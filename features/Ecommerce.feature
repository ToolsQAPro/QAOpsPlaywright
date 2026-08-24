Feature: Ecommerce validations
  @Regression
  Scenario: Placing the Order
    Given a login  to Ecommerce application with "helloindia@gmail.com" and "Learning@830$3mK2"
    When Add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 4" is displayed in the Cart
    When Enter valid details and Place the Order
    Then Verify Order is present in the OrderHistory

  @Smoke
  Scenario Outline: Placing the Order
    Given a login  to Ecommerce2 application with "<username>" and "<password>"
    Then Verify Error message is displayed

    Examples:
      | username             | password          |
      | helloindia@gmail.com | Learning@830$3mK2 |
      | india@gmail.com      | Hello886%tt7&     |
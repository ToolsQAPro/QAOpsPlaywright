Feature: Ecommerce validations
  @Validation
  @Smoke
  Scenario Outline: Placing the Order
    Given a login  to Ecommerce2 application with "<username>" and "<password>"
    Then Verify Error message is displayed
    
    Examples:
        | username                | password          | 
        | helloindia@gmail.com    | Learning@830$3mK2 | 
        | india@gmail.com         | Hello886%tt7&     |


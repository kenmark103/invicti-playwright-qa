# Bug Report: Problem User Checkout Name Fields

## Summary

Checkout does not retain the entered customer name correctly when using the `problem_user` account. The first name is shown as `Doe`, and the last name field is empty. This causes both problem-user checkout tests to fail.

## Affected User

`problem_user`

## Steps to Reproduce

1. Log in as `problem_user`.
2. Add the Sauce Labs Backpack to the cart and proceed to checkout.
3. Enter a first name, last name, and postal code.
4. Observe the name fields or continue through checkout.

## Expected Result

The checkout form retains the entered first and last names, and checkout can proceed with the entered customer details.

## Actual Result

The first name is displayed as `Doe` and the last name field is empty. Checkout information does not match the entered values.

## Affected Tests

- `verify information fields retain values`
- `complete backpack checkout successfully`
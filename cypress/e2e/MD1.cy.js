import { HomePage } from "../pageObjects/HomePage";
import { InteractionsPage } from "../pageObjects/interactionsPage";
import { SelectablesPage } from "../pageObjects/selectablesPage";

describe("demoqa scenarios", () => {
  context("Without auto login", () => {
    beforeEach(() => {
      HomePage.visit();
    });

    it("Category", () => {
      // Click Interactions card
      HomePage.interactionsCard.click();

      // Click Selectable option
      InteractionsPage.selectableOption.click();

      // Click Grid button
      SelectablesPage.gridButton.click();

      // Click - “Two”, “Four”, “Six”, “Eight”
      SelectablesPage.numberBox.contains("Two").click();
      SelectablesPage.numberBox.contains("Four").click();
      SelectablesPage.numberBox.contains("Six").click();
      SelectablesPage.numberBox.contains("Eight").click();

      // Validate that “Two”, “Four”, “Six”, “Eight” are highlighted
      SelectablesPage.activeEvenNumber.should('contain.text', 'Two');
      SelectablesPage.activeEvenNumber.should('contain.text', 'Four');
      SelectablesPage.activeEvenNumber.should('contain.text', 'Six');
      SelectablesPage.activeEvenNumber.should('contain.text', 'Eight');

      // Validate that “One”, “Three”, “Five”, “Seven”, “Nine” are not highlighted
      SelectablesPage.numberBox.should('contain.text', 'One');
      SelectablesPage.numberBox.should('contain.text', 'Three');
      SelectablesPage.numberBox.should('contain.text', 'Five');
      SelectablesPage.numberBox.should('contain.text', 'Seven');
      SelectablesPage.numberBox.should('contain.text', 'Nine');
      
    });
  });
});
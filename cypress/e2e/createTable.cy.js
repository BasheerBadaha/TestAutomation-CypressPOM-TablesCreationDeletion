import MainPage from "../pages/mainPage"

const mainPage = new MainPage


describe('Create Table Tests', () => {

beforeEach(() => {
    cy.visit('');
});
  
  it('Navigate to the created table', () => {
    mainPage.clickCreateTable()
    mainPage.fillCreateTableForm('TestHash','Range','3','3')
    mainPage.clickSubmitForm()
    cy.url().should('eq', 'http://localhost:8001/')
    
  }),

  it('Create Table Error', () => {
    mainPage.clickCreateTable()
    mainPage.fillCreateTableForm(' ',' ','3','3')
    mainPage.clickSubmitForm()
    cy.url().should('eq', 'http://localhost:8001/create-table')
    cy.get("#error-wrapper > div").should('be.visible')
  })

})
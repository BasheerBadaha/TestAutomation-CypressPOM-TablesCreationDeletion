import TableDetails from "../pages/tableDetails"
import MainPage from "../pages/mainPage"


const tableDetails = new TableDetails
const mainPage = new MainPage


describe('Table Details', () => {

beforeEach(() => {
    cy.visit('');
});
  

  it('Navigate Table Details Tabs', () => {
    mainPage.clickCreateTable()
    mainPage.fillCreateTableForm('TestHash','Range','3','3')
    mainPage.clickSubmitForm()
    mainPage.clickTheCreated()
    mainPage.assertOpenedTable()
  })

})
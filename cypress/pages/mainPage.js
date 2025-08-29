import BasePage from "./basePage"

const createTableButton = "a[href='/create-table']"
const tableName = "#TableName"
const hashAttributeName = "#HashAttributeName"
const rangeAttributeName = "#RangeAttributeName"
const readCapacityUnits = "#ReadCapacityUnits"
const writeCapacityUnits = "#WriteCapacityUnits"
const hashAttributeType = "[name='HashAttributeType']"
const rangeAttributeType = "[name='RangeAttributeType']"
const submitButton = "#saveButton"

function randomName() { // function to type a random text in the alias field everytime
    var text = "";
    var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (var i = 0; i < 5; i++)
        text += possible.charAt(Math.floor(Math.random() * possible.length));

    return text;
}  

var tableRandomName = ''

export default class mainPage extends BasePage {

clickCreateTable(){
return cy.get(createTableButton).click()
}

fillCreateTableForm(hash,range,read,write){

    tableRandomName = randomName()

    cy.get(tableName).type(tableRandomName),
    cy.get(hashAttributeName).type(hash),
    cy.get(rangeAttributeName).type(range),
    cy.get(readCapacityUnits).type(read),
    cy.get(writeCapacityUnits).type(write),
    cy.get(hashAttributeType).select('String'),
    cy.get(rangeAttributeType).select('String')

}
clickSubmitForm(){
    return cy.get(submitButton).click()
    }

clickTheCreated(){
    cy.get('.list-group-item').contains(tableRandomName).click()
}

deleteTheCreated(){
cy.get(`[data-table-name=(${tableRandomName})] > .badge-danger`)

}

assertOpenedTable(){

    cy.url().should('contain', tableRandomName)
  
}
}
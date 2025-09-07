describe('Post,GET,PATCH',() =>{
beforEach(()=>{
let token = 'token=abc123' ;
})


after(()=> {
   //cy.logOut();
});


 it.only('CRU ', () => {
    const payload = {
    "firstname": "Viaan",
    "lastname": "Brown",
    }
    cy.request({ url: "https://restful-booker.herokuapp.com/booking",
    method:'GET',
    headers: { 
        'Content-Type': 'application/json' 
      },
      body: payload
    }).then((response) => {
        cy.log(response.body)
        cy.pause()

    })

  //Post

    const bookingData ={
        "firstname": "Jim",
        "lastname": "Brown",
        "totalprice": 111,
        "depositpaid": true,
        "bookingdates": {
          "checkin": "2025-01-01",
          "checkout": "2025-01-05"
        },
        "additionalneeds": "Breakfast"
      }
     cy.request({
      method: 'POST',
      url: 'https://restful-booker.herokuapp.com/booking',
      headers: { 
        'Content-Type': 'application/json' 
      },
      body: bookingData 
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('bookingid')
     expect(response.body.booking).to.deep.equal(bookingData)
    })

     //PUT
    const putPayLoad = { 
     "firstname" : "Dipashree",
     "lastname" : "G",
     "totalprice" : 180,
     "depositpaid" : true,
     "bookingdates" : {
      "checkin" : "2025-08-31",
      "checkout" : "2025-09-04"
    },
    "additionalneeds" : "Breakfast"
   }

    cy.request({
     method:'PUT',
     Url:`https://restful-booker.herokuapp.com/booking/${bookingId}`,
     headers:{
         'Content-Type':'application/json',
          'Accept': 'application/json',
         'Cookie': 'token=abc123' 
        },
        body:putPayLoad
      }).then((putresponse) =>{
        cy.log("putresponse.body.firstname")
        cy.log('lastname is , putresponse.body.lastname')
        cy.log('putresponse.body.totalprice') 
      })
       
      //PATCH
      const patchPayload = { 
      "firstname" : "DipashreeQA",
       "lastname" : "ST",
       "additionalneeds" : "dinner"

    } 
      
    cy.request({
        method:'PATCH',
        url:`https://restful-booker.herokuapp.com/booking/${bookingId}`,
        headers:{
        'Content-Type':'application/json',
         'Accept': 'application/json',
         'Cookie': 'token=abc123'
        },  
        body: patchPayload
    }).then((patchresponse)=> {
        cy.log('firstname is',patchResp.body.firstname) 
       cy.log('lastname ----',patchResp.body.lastname) 

    })





   





})


    
})


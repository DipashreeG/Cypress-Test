describe('API', () => {
  beforeEach(() => {
  })

  it('GET Booking by ID', () => {
    cy.request({
      method: 'GET',
      url: 'https://restful-booker.herokuapp.com/booking/1',   // Replace 1 with any valid booking id
      headers: { "Content-Type": "application/json" }
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('firstname')
      expect(response.body).to.have.property('lastname')
    })
  })


 it('POST', () => {
    cy.request({
      method: 'POST',
      url: 'https://restful-booker.herokuapp.com/booking',
      headers: { 
        'Content-Type': 'application/json' 
      },
      body: {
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
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('bookingid')
     expect(response.body.booking).to.have.property('firstname', 'Jim')
     
    })
  })
//})

 it.only('POST with bookingData ', () => {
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
     // expect(response.body.booking).to.have.property('firstname', 'Jim')
     expect(response.body.booking).to.deep.equal(bookingData)
    })

      
     

  })
//})

 it.only('POST with bookingData ', () => {
  //const payload ={
      //   "firstname": "Jim",
      //   "lastname": "Brown",
      //   "totalprice": 111,
      //   "depositpaid": true,
      //   "bookingdates": {
      //     "checkin": "2025-01-01",
      //     "checkout": "2025-01-05"
      //   },
      //   "additionalneeds": "Breakfast"
      // }
       const bookingId = 4
     cy.request({
      method: 'GET',
      url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
      headers: { 
        'Content-Type': 'application/json' 
      },
      //body:payload 
  
    }).then((resp) => {
      console.log(resp.body)
      expect(resp.status).to.eq(200)
      const firstName = resp.body.firstname 
      const lastname = resp.body.lastname
      const checkinDates =  resp.body.bookingdates.checkin
      const checkoutDates =  resp.body.checkout
      expect(response.body.firstname).to.eq(payload.firstname) 
      expect(response.body.lastname).to.eq(payload.lastname)
       expect(typeof(response.body.lastname)).to.eq('string') 
      cy.log(`The guest details ${firstName} ${lastname} } and checkin date was ${checkinDates}`);
    })

    



  })
})









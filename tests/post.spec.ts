import {test, expect} from '@playwright/test';

test('creating the post', async ({request}) => {
    
     const response = await request.post('https://restful-booker.herokuapp.com/booking',{
        data:{
                firstname: 'Sai',
                lastname: 'Ganesh',
                totalprice: 500,
                depositpaid: true,
                bookingdates: {
                    checkin: '2026-08-20',
                    checkout: '2026-08-25'
                },
                additionalneeds: 'Breakfast'
            }
     })

    console.log('Status:', response.status());
    console.log('Response:', await response.text());

    expect(response.status()).toBe(200);

})
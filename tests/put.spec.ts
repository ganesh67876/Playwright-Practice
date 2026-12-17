import { test, expect } from '@playwright/test';

test('Create, Authenticate and Update Booking', async ({ request }) => {

    // 1. Create booking
    const postResponse = await request.post(
        'https://restful-booker.herokuapp.com/booking',
        {
            data: {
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
        }
    );

    expect(postResponse.status()).toBe(200);

    const postData = await postResponse.json();

    const bookingId = postData.bookingid;

    console.log('Booking ID:', bookingId);


    // 2. Authentication
    const authResponse = await request.post(
        'https://restful-booker.herokuapp.com/auth',
        {
            data: {
                username: 'admin',
                password: 'password123'
            }
        }
    );

    expect(authResponse.status()).toBe(200);

    const authData = await authResponse.json();

    const token = authData.token;

    console.log('Authentication successful');


    // 3. Update booking
    const putResponse = await request.put(
        `https://restful-booker.herokuapp.com/booking/${bookingId}`,
        {
            headers: {
                Cookie: `token=${token}`
            },
            data: {
                firstname: 'Sai Rupesh',
                lastname: 'Ganesh Sai',
                totalprice: 1500,
                depositpaid: true,
                bookingdates: {
                    checkin: '2026-08-21',
                    checkout: '2026-08-26'
                },
                additionalneeds: 'Lunch'
            }
        }
    );

    console.log('PUT Status:', putResponse.status());

    expect(putResponse.status()).toBe(200);

    const putData = await putResponse.json();

    console.log('Updated Booking:', putData);
});
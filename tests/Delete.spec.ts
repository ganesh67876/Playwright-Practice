import { test, expect } from '@playwright/test';

test('Create, Authenticate and Delete Booking', async ({ request }) => {

    // Create Booking
    const response = await request.post(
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

    expect(response.status()).toBe(200);

    const data = await response.json();

    const bookingId = data.bookingid;

    console.log('Booking ID:', bookingId);


    // Authentication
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


    // Delete Booking
    const deleteResponse = await request.delete(
        `https://restful-booker.herokuapp.com/booking/${bookingId}`,
        {
            headers: {
                Cookie: `token=${token}`
            }
        }
    );

    console.log('DELETE Status:', deleteResponse.status());

    expect(deleteResponse.status()).toBe(201);


    // Verify Booking is deleted
    const getResponse = await request.get(
        `https://restful-booker.herokuapp.com/booking/${bookingId}`
    );

    console.log('GET Status after DELETE:', getResponse.status());

    expect(getResponse.status()).toBe(404);
});
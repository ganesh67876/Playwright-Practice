import {test, expect} from '@playwright/test';

test('Get a specific Booking', async ({request}) => {

      const bookingId = 1;

      const response = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingId}`);

      const data = await response.json();
 
      console.log(data);

      expect(response.status()).toBe(200);

      expect(data.firstname).toBe('Eric');

});
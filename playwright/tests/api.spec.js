import {test, request} from '@playwright/test'

const baseURL = 'https://www.shoppersstack.com/shopping/'
let userId;
let Token;
test('api testing', async({request})=>{

    //LOGINNNNNNNNNNNNN
    {
        const response_login_post = await request.post(`${baseURL}/users/login`, {
            data: {
                email: "shinrahono@gmail.com",
                password: "Aa1@0000000",
                role: "SHOPPER"
            }, ignoreHTTPSErrors : true
        });
        const response = await response_login_post.json();
        userId = response.data.userId;
        Token = response.data.jwtToken;
        console.log(response)
    }


    //PRODUCTTTTTTTTTTT

    {
        const response_product_get = await request.get(`${baseURL}/products/alpha`, {
            ignoreHTTPSErrors : true
        });
        const response = await response_product_get.json();
        // console.log(response)
    }

    //WISHLISTTTTTTT

    {
        const response_wishlist_post = await request.post(`${baseURL}/shoppers/${userId}/wishlist`, {
            data : {
                productId : "59",
                quantity : "21"
            },
            headers : {
                Authorization: `Bearer ${Token}`
            }, ignoreHTTPSErrors : true
        });

        const response = await response_wishlist_post.json();
        console.log(response)
        
        //getttt

        const response_wishlist_get = await request.get(`${baseURL}/shoppers/${userId}/wishlist`, {
            headers : {
                Authorization : `Bearer ${Token}`
            }, ignoreHTTPSErrors : true
        });

        const response2 = await response_wishlist_get.json();
        console.log(response2)

        //delete
        const productId = 59;
        const response_wishlist_delete = await request.delete(`${baseURL}/shoppers/${userId}/wishlist/${productId}`, {
            headers : {
                Authorization : `Bearer ${Token}`
            }, ignoreHTTPSErrors : true
        });

    }

    //CARTTTTTTTttttttttttttt

    {
        const response_cart_post = await request.post(`${baseURL}/shoppers/${userId}/carts`, {
            body : {
                productId: "59",
                quantity: "5"
            },
            headers : {
                Authorization : `Bearer ${Token}`
            }, ignoreHTTPSErrors : true
        });

        const response = await response_cart_post.json()
        console.log(response)


        //gettttttt

        // const response_cart_get = await request.get(`${baseURL}/shoppers/${userId}/carts`, {
        //     headers : {
        //         Authorization : `Bearer ${Token}`
        //     }, ignoreHTTPSErrors : true
        // });

        // const response2 = await response_cart_get.json()
        // console.log(response2)


    }
    
})


import {test} from "@playwright/test"

// test("block 1" , async() => {
//     console.log("1");
// })

// test.only("block 2" , async() => {
//     console.log("2");
// })
// test.only("block 3" , async() => {
//     console.log("3");
// })
// test.skip("block 4" , async() => {
//     console.log("4");
// })
// test("block 5" , async() => {
//     console.log("5");
// })

// test.fixme("gay" , async()=> {
//     console.log("gay")
// })

// test.describe('login', ()=>{
//     console.log("login initiated")
//     test("valid login", async({browserName, page})=>{
//         if(browserName === "chromium")
//         console.log("login done, enjoy")
//     })
//     test("invalid login", async({browserName, page})=>{
//         if(browserName !== "chromium")
//         console.log("could not login")
//     })
// })

test.fail("fail this shit" , async({page})=> {
    page.goto("http://www.google.com")
})

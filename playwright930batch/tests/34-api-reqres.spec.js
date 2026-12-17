const { test, expect } = require("@playwright/test")


test("Api testing GET request - reqres", async ({ request }) => {
    const rawRes=await request.get('https://reqres.in/api/users?page=2', {
        headers: {
            "x-api-key":"reqres_d7e987abe96443a6ab3ab60f59ed3013",
             "Content-Type":"application/json"    }
    })
    //console.log(rawRes)
    console.log("--------------------")
    console.log(await rawRes.json())
    const response= await rawRes.json()
    expect(await response.page).toBe(2)
    expect(await response.total_pages).toBe(2)
    expect(await response.data[0].first_name).toBe('Michael')

})

test('Api testing POST request - reqres',async({request})=>{
    const body={"name":"Tanish"}
    const rewRes=await request.post('https://reqres.in/api/users',{
      headers:{
        "x-api-key":"reqres_d7e987abe96443a6ab3ab60f59ed3013",
        "Content-Type":"application/json"
      }  ,
      data : body
    })
    console.log(rewRes)
    const response=await rewRes.json()
    console.log(response)
    expect(await response.name).toBe(body.name)
    const newUserId=await response.id
    await expect(rewRes.status()).toBe(201)
    expect (await rewRes.statusText()).toBe('Created')
})

test("Api testing Update request - reqres",async({request})=>{
    const body={"name": "Tanish", "job": "developer"}
    const updatedRes = await request.put('https://reqres.in/api/users/90',{
        headers:{
        "x-api-key":"reqres_d7e987abe96443a6ab3ab60f59ed3013",
        "Content-Type":"application/json"
      }  ,
      data : body
    })
    console.log(await updatedRes.json())
    await expect(updatedRes.status()).toBe(200)
    })

test("Api testing delete request - reqres",async({request})=>{  
    const deletedRes = await request.delete('https://reqres.in/api/users/90',{
        headers:{
        "x-api-key":"reqres_d7e987abe96443a6ab3ab60f59ed3013",
        "Content-Type":"application/json"
      } 
    })
    console.log(deletedRes)
    //console.log(await deletedRes.json())
    await expect(deletedRes.status()).toBe(204)
    await expect(deletedRes.statusText()).toBe('No Content')
    
})   
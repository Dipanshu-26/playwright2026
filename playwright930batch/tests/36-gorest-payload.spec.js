import { test, expect } from "@playwright/test"

import postData from "../payload/goRestData"
import patchData from "../payload/goRestNewUpdate"
console.log(postData)
for(let i=0;i<postData.length;i++){
test(`api testing gorest for user ${i+1} `, async ({ request }) => {
    //const postData = { "name": "jay kumar", "email": `jaykumar${Date.now()}@example.com`, "status": "active" }
    //const updateData = { "name": "rani" }

    const auth_headers = {
        "Authorization": "Bearer 6ca33db2144af2993f79cefc221728d2983c894ce62af031a50b140e1b7baca9",
        "Content-Type": "application/json"
    }

    console.log("post method------------------------------")
    let userid;
    const postResponse = await request.post('https://gorest.co.in/public/v3/users',
        {
            data: postData[i],
            headers: auth_headers
        }
    )

    const postRes = await postResponse.json()
    console.log(postRes)
    console.log(`---------${(postRes.name)}--------`)
    await expect(postRes.name).toBe(postData[i].name)
    await expect(postResponse.status()).toBe(201)
    await expect(postResponse.statusText()).toBe("Created")

    //get id of user 
    userid = postRes.id

    // list user
    console.log("get method------------------------------")

    const getResponse = await request.get('https://gorest.co.in/public/v3/users',
        { headers: auth_headers }
    )
    const getRes = await getResponse.json()
    console.log(getRes)
    await expect(getResponse.status()).toBe(200)



console.log("update method------------------------------")

const updateResponse = await request.patch(`https://gorest.co.in/public/v3/users/${userid}`,
    {
        data: patchData[i],
        headers: auth_headers
    }
)
const updateRes = await updateResponse.json()
console.log(updateRes)

await expect(getResponse.status()).toBe(200)
await expect(updateRes.name).toBe(patchData[i].name)

console.log("delete method------------------------------")

const deleteResponse = await request.delete(`https://gorest.co.in/public/v3/users/${userid}`,
    { headers: auth_headers}
)

console.log(deleteResponse)
await expect(deleteResponse.status()).toBe(204)
})
}
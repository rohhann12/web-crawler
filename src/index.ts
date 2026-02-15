import { normalizeUrl } from "./utils/normalizeUrl"

const {client}=require("./config/redis")
async function takeSeedUrl(links:[]){
    links.map(link=>{
        console.log("link",link)     
        return normalizeUrl(link)
    })
}


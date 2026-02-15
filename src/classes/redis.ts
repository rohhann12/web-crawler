const { createClient } = require("redis");
type RedisClientType = ReturnType<typeof createClient>;


export class RedisClass{
    private static instance: RedisClass;
    private client: RedisClientType;
    private readonly QUEUE="init_queue"

    constructor(client: RedisClientType){
        this.client = client;
    }

    static async init(){
        if(!RedisClass.instance){
            const client=createClient({
                url:""
            })
            client.on("error",(err:string)=>{
                console.log("error",err)
            })
            await client.connect()
            RedisClass.instance = new RedisClass(client);
        }
        return RedisClass.instance
    }
}
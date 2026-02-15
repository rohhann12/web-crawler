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
    async enqueue(data:any){
        try {    
            await this.client.lPush("init_queue",JSON.stringify(data))
        } catch (error) {
            console.log("err",error)
        }
    }
    async dequeue(data:any){
        try{
            const link=await this.client.BrPop(this.QUEUE,0)
            if (!link) return null;
            // not sure here
            return link ? JSON.parse(link.element) : null
        }catch(e){
            console.error("err",e)
        }
    }
}
const express =require( "express" )
const app = express()
const port =5000


let allState =[
     {id: "1",
        state:"Oyo",
        capital: 'Ibadan',
        governor:'Engr.Oluseyi Makinde',
        population:'7.5M',
        stateUrl: "oyostate.gov.ng",
        },

        {id: "2",
        state:"Osun",
        capital: 'Osogbo',
        governor:'Ademola Adeleke',
        population:'4.2M',
        stateUrl: "osun.gov.ng",
        },

        {id: "3",
        state:"Ogun",
        capital: 'Abeokuta',
        governor:'Dapo Abiodun',
        population:'6.0m',
        stateUrl: "ogun.gov.ng",
        },

        {id: "3",
        state:"Ogun",
        capital: 'Abeokuta',
        governor:'Dapo Abiodun',
        population:'6.0m',
        stateUrl: "ogun.gov.ng",
        },

        {id: "3",
        state:"Ogun",
        capital: 'Abeokuta',
        governor:'Dapo Abiodun',
        population:'6.0m',
        stateUrl: "ogun.gov.ng",
        },
        {id: "3",
        state:"Ogun",
        capital: 'Abeokuta',
        governor:'Dapo Abiodun',
        population:'6.0m',
        stateUrl: "ogun.gov.ng",
        },

        {id: "3",
        state:"Ogun",
        capital: 'Abeokuta',
        governor:'Dapo Abiodun',
        population:'6.0m',
        stateUrl: "ogun.gov.ng",
        },

        {id: "3",
        state:"Ogun",
        capital: 'Abeokuta',
        governor:'Dapo Abiodun',
        population:'6.0m',
        stateUrl: "ogun.gov.ng",
        },

        {id: "3",
        state:"Ogun",
        capital: 'Abeokuta',
        governor:'Dapo Abiodun',
        population:'6.0m',
        stateUrl: "ogun.gov.ng",
        },

        {id: "3",
        state:"Ogun",
        capital: 'Abeokuta',
        governor:'Dapo Abiodun',
        population:'6.0m',
        stateUrl: "ogun.gov.ng",
        },

        {id: "3",
        state:"Ogun",
        capital: 'Abeokuta',
        governor:'Dapo Abiodun',
        population:'6.0m',
        stateUrl: "ogun.gov.ng",
        },

        {id: "3",
        state:"Ogun",
        capital: 'Abeokuta',
        governor:'Dapo Abiodun',
        population:'6.0m',
        stateUrl: "ogun.gov.ng",
        },
        {id: "3",
        state:"Ogun",
        capital: 'Abeokuta',
        governor:'Dapo Abiodun',
        population:'6.0m',
        stateUrl: "ogun.gov.ng",
        },

        {id: "3",
        state:"Ogun",
        capital: 'Abeokuta',
        governor:'Dapo Abiodun',
        population:'6.0m',
        stateUrl: "ogun.gov.ng",
        },

]

app.get("/", (req,res) =>{
    res.send(allState)
})

    app.listen(port,(err) =>{
        if(err){
            console.log('Error Occur when loading app at port',err);
        }else{
            console.log('app is running on port');
            
        }
    })

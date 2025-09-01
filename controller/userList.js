let users = [
    {id: 1, name: "Bhavaya", age:20},
    {id: 2, name:"Samriti", age:20},
    {id:3, name:"Roop", age:20},
    {id:4, name:"ABC", age:21}
];

const getUsers = (req, res)=>{
    res.send({message:"GET API called", data:users});
};

const insertUser = (req, res) =>{
    const newUser = {id: users.length+1, ...req.body};
    users.push(newUser);
    res.send({message:"POST API called ", data:newUser});
};

const updateUser = (req, res) =>{
    const userId = Number(req.params.id);
    const user = users.find(u=> u.id === userId);

    if(!user){
        return res.status(404).send({message:"User not found"});
    }

    Object.assign(user, req.body);
    res.send({message:"PUT API called ", data: user})
};

const deleteUser = (req, res) =>{
    const userId = parseInt(req.params.id);
    users = users.filter(u=> u.id!== userId);
    res.send({message:"DELETE API called", remainingData: users});
};

module.exports={getUsers, insertUser, updateUser, deleteUser};
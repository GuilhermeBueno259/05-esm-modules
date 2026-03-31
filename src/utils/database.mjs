const databaseType = {
    userType: "admin",
    typeData: "datalocal",
};

async function connectToDatabase(dataName) {
    console.log(`conectado ao banco ${dataName}`);
}

async function disconnectDatabase() {
    console.log("desconectadno do banco de dados");
}

export {
    connectToDatabase,
    disconnectDatabase,
    databaseType,
};

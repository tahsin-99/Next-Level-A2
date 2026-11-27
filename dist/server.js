import app from "./app";
const port = 5000;
const startServer = () => {
    try {
        app.listen(port, () => {
            console.log(`The server is running PORT ${port} !!`);
        });
    }
    catch (error) {
        console.error("Failed to connect server", error);
    }
};
//# sourceMappingURL=server.js.map
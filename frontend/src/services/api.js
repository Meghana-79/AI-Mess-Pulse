import axios from "axios";

const API = axios.create({

    baseURL: "http://127.0.0.1:5000/api"

});

export const getTodayMenu = () =>
    API.get("/menu/");

export const submitFeedback = (data) =>
    API.post("/feedback/submit", data);

export const getLiveFeedback = () =>
    API.get("/feedback/");

export const getAlerts = () =>
    API.get("/alerts/");

export const publishMenu = (data) =>
    API.post("/menu/publish", data);
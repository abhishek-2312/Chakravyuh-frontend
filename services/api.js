import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

export const getTriggers = () => API.get("/triggers");
export const getBattlecards =()=>API.get("/battlecard");
export const getOutreach=()=>API.get("/Outreach");


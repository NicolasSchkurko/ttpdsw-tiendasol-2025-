import express from "express"
import { loggerMiddleware } from "../middlewares/loggerMiddleware.js"

export function comercioErrorHandler(err, _req, res, _next) {
    console.log(err.message)

    if(err.constructor.name) {
        return
    }

    res.status(500).json({ error: "Ups. Algo sucedio en el servidor."})
}
import mongoose from "mongoose";

const tarefaSchema = new mongoose.Schema(
    {
        titulo:{
            type: String,
            require: [true,"Titulo obrigatório"],
            trim: true,
            minlength: [4,"Demasiado curto"],
            maxlength: [120,"Titulo demasiado comprido"],
        },
        feito:{
            type: Boolean,
            default: false,
        },
    },
    {timestamps : true},       
);

export const Tarefa= mongoose.model("Tarefa", tarefaScrema);
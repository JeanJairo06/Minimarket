import { Categoria } from "./categoria";

export class Producto{
    idPro!: number;
    nombre!: string;
    descripcion!: string;
    precio!: number;
    stock!: number;
    categoria!: Categoria;
    createAt!: Date;
}
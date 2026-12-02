import { IsBoolean, IsEnum, IsInt, IsOptional, IsPositive, IsString, Min, MinLength } from "class-validator"
import { Caketype } from "../../generated/prisma/enums.js"

export class CreateCakeDto {
    @IsString({message: "A névnek szövegnek kell lennie"})
    @MinLength(3, {message: "A névnek minimum 3 karakter hosszúnak kell lennie"})
    name: string

    @IsInt()
    @Min(0)
    price: number

    @IsInt()
    @IsPositive()
    meret: number

    @IsEnum(Caketype)
    fajta: Caketype

    @IsOptional()
    @IsBoolean()
    lactoseFree?: boolean
}



import { IsBoolean, IsDecimal, IsInt, IsNumber, IsString, MaxLength, Min } from "class-validator"

export class CreateIcecreamDto {

    @IsString({message: "A névnek szövegnek kell lennie"})
    name: string

    @IsInt()
    @Min(0)
    price: number

    @IsBoolean()
    available: boolean

    @IsNumber()
    stock: number
}

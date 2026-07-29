import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateStudentDTO{
    @IsNumber()
    @IsNotEmpty()
    rollno: number;

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsNotEmpty()
    @IsString()
    subject: string;

}
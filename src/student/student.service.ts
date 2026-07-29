import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateStudentDTO } from 'dto/student.dto';
import { UpdateStudentDTO } from 'dto/updateDto';

@Injectable()
export class StudentService  {
    constructor(private prisma : PrismaService) {}

    async create(createStudentDTO: CreateStudentDTO) {
        return this.prisma.student.create({
            data: createStudentDTO
        })
    }

    async findAll() {
        return this.prisma.student.findMany();
    }
    
    async findOne(rollno: number) {
        return this.prisma.student.findUnique({
            where: {
                rollno: rollno
            }
        })
    }

    async delete(rollno:number){
        return this.prisma.student.delete({
            where: {
                rollno:rollno
            }
        })
    }
   
    async update(rollno:number,updatestudentDTO:UpdateStudentDTO){

        return this.prisma.student.update({
            where : {
                rollno:rollno
            },
            data : updatestudentDTO
        })

}
}

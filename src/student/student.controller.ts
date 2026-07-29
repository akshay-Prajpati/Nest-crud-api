import { Controller, Post,Put, Body, Get, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { StudentService } from './student.service';
import { CreateStudentDTO } from 'dto/student.dto';
import { UpdateStudentDTO } from 'dto/updateDto';



@Controller('student')
export class StudentController {
    constructor (private studentService: StudentService) {}

    @Post()
    async create(@Body() createStudentDTO: CreateStudentDTO) {
        return this.studentService.create(createStudentDTO);
    }

    @Get()
    async findAll()
    {
        return this.studentService.findAll();
    }
    
    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number){
        return this.studentService.findOne(id);
    }
    
    @Delete(':id')
    async delete(@Param('id', ParseIntPipe) id: number){
        return this.studentService.delete(id);
    }

    @Put(':id')
    async update(@Param('id',ParseIntPipe) id:number , @Body() updatestudentDTO:UpdateStudentDTO){
        return this.studentService.update(id,updatestudentDTO);
    }
}

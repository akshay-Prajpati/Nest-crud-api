import {PartialType} from '@nestjs/mapped-types';
import { CreateStudentDTO } from './student.dto';

export class UpdateStudentDTO extends PartialType(CreateStudentDTO)
{
    
}
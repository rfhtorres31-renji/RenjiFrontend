export interface NewReport {
    title: string,
    accidentTypeId: string,
    description: string,
    location: string
}

export interface AccidentTypes
{
    Id: number,
    Name: string,
}
interface ReferencePlansSteps
{
    StepNo: number;
    Description: string;
}

export interface ReferencePlans 
{
    Title: string;
    Steps: ReferencePlansSteps[];
    Hazards: string;
    AccidentType: string;
    CreatedAt: Date;
    UpdatedAt: Date;
}
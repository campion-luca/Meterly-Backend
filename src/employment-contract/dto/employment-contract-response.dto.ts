export class EmploymentContractResponseDto {
  employment_contract_id: number;
  user: {
    user_number: string | null;
    masterData?: {
      first_name: string;
      last_name: string;
    };
  };
  hire_date: string | null;
  termination_date: string | null;
  is_active: boolean;
}

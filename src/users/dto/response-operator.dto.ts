export class UserResponseDto {
  user_id: number;
  masterData?: {
    first_name: string;
    last_name: string;
  };
}

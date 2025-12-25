export type User = {
  id: number;
  email: string;
  name: string;
  imageUrl: string;
};

export type SignUpParams = {
  email: string;
  name: string;
  password: string;
  checkout?: boolean;
  dialogId: string;
};

export type SignInParams = Omit<SignUpParams, 'name'>;

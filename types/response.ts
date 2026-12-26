export type ActionState = {
  success: boolean;
  message: string;
  email: string;
  errors: Record<string, string[]>;
};

export type WorkspaceActionState<T = undefined> = {
  success: boolean;
  message: string;
  errors: {
    name?: string[];
    description?: string[];
  };
  data?: T;
};
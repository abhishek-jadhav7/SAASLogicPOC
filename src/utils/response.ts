export class appError extends Error {
    errorCode:number;
    httpStatus?:string;

  constructor(errorCode: number, message: string, httpStatus?: string) {
    super(message);
    this.httpStatus = httpStatus;
    this.errorCode = errorCode;
  }
}

export class resultResponse {
  status: number;
  message: string;
  data?: any;

  constructor(status: number, message: string, data?: any) {
    this.status = status;
    this.message = message;
    this.data = data;
  }
}

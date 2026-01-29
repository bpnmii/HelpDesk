type ServiceStatus = "active" | "inative";

type Service = {
  name: string;
  amount: number;
  status: ServiceStatus;
  service: {
    name: string;
    amount: number;
    status: ServiceStatus;
  };
};

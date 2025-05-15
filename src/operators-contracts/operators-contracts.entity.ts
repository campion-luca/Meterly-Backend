import { Entity, ManyToOne, JoinColumn, PrimaryColumn } from 'typeorm';
import { Contract } from '../contracts/contracts.entity';
import { Operator } from '../operators/operators.entity';

@Entity({ name: 'operators_contracts', schema: 'config' })
export class OperatorsContracts {
  @PrimaryColumn({ name: 'operator_id', type: 'varchar', length: 30 })
  operatorId: string;

  @PrimaryColumn({ name: 'contract_id', type: 'varchar', length: 10 })
  contractId: string;

  @ManyToOne(() => Operator, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'operator_id' })
  operator: Operator;

  @ManyToOne(() => Contract, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'contract_id' })
  contract: Contract;
}

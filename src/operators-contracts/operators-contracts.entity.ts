import { Contract } from 'src/contracts/contracts.entity';
import { Operator } from 'src/operators/operators.entity';
import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity({ schema: 'core', name: 'operators_contracts' })
export class OperatorsContracts {

  @ManyToOne(() => Operator, (operator) => operator.assignments)
  @JoinColumn({ name: 'operator_id' })
  operator: Operator;

  @ManyToOne(() => Contract, (contracts) => contracts.assignments)
  @JoinColumn({ name: 'contract_id' })
  load: Contract;
}

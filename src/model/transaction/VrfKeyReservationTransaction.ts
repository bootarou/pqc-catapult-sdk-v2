import { EmbeddedTransactionBuilder, TransactionBuilder } from 'catbuffer-typescript';
import { Convert } from '../../core/format';
import { PublicAccount, UnresolvedAddress } from '../account';
import { NetworkType } from '../network/NetworkType';
import { UInt64 } from '../UInt64';
import { Deadline } from './Deadline';
import { Transaction } from './Transaction';
import { TransactionInfo } from './TransactionInfo';
import { TransactionType } from './TransactionType';

/** Read-only REST representation for Explorer. Use the PQC v3 SDK to construct or sign a reservation. */
export class VrfKeyReservationTransaction extends Transaction {
    constructor(
        network: NetworkType,
        version: number,
        deadline: Deadline,
        maxFee: UInt64,
        public readonly nextRoot: string,
        public readonly previousRoot: string,
        public readonly previousActivationHeight: UInt64,
        public readonly previousNextRoot: string,
        public readonly previousNextActivationHeight: UInt64,
        signature?: string,
        signer?: PublicAccount,
        transactionInfo?: TransactionInfo,
    ) {
        super(TransactionType.VRF_KEY_RESERVATION, network, version, deadline, maxFee, signature, signer, transactionInfo);
        for (const [name, key] of Object.entries({ nextRoot, previousRoot, previousNextRoot })) {
            Convert.validateHexString(key, 64, 'Invalid ' + name);
        }
    }

    protected createBuilder(): TransactionBuilder {
        throw new Error('Use the PQC v3 SDK to serialize an iVRF key reservation.');
    }

    public toEmbeddedTransaction(): EmbeddedTransactionBuilder {
        throw new Error('An iVRF key reservation cannot be embedded.');
    }

    public resolveAliases(): VrfKeyReservationTransaction {
        return this;
    }

    public shouldNotifyAccount(address: UnresolvedAddress): boolean {
        return this.isSigned(address);
    }
}

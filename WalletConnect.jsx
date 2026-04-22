import { useState } from 'react'
import {
  useAccount,
  useConnect,
  useDisconnect,
  useBalance,
  useSwitchChain,
  useChainId,
} from 'wagmi'
import { arcTestnet } from './config'
import './wallet.css'

// USDC contract address on Arc Testnet (Circle official)
const USDC_ADDRESS = '0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238'

function trimAddr(addr) {
  return addr ? addr.slice(0, 6) + '...' + addr.slice(-4) : ''
}

export function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect, connectors, isPending, error: connectError } = useConnect()
  const { disconnect } = useDisconnect()
  const chainId = useChainId()
  const { switchChain, isPending: isSwitching } = useSwitchChain()

  const { data: nativeBalance } = useBalance({ address, watch: true })
  const { data: usdcBalance } = useBalance({
    address,
    token: USDC_ADDRESS,
    watch: true,
  })

  const isWrongNetwork = isConnected && chainId !== arcTestnet.id
  const metaMask = connectors.find(c => c.name === 'MetaMask') || connectors[0]

  return (
    <div className="page">
      <nav className="nav">
        <div className="logo">arc<span>fx</span></div>
        <div className="nav-right">
          {isConnected ? (
            <div className="wallet-pill connected">
              <span className="dot-green" />
              <span className="addr">{trimAddr(address)}</span>
              <button className="disconnect-btn" onClick={() => disconnect()}>
                disconnect
              </button>
            </div>
          ) : (
            <div className="wallet-pill">
              <span className="dot-gray" />
              <span style={{ color: 'var(--t2)', fontSize: '13px' }}>not connected</span>
            </div>
          )}
        </div>
      </nav>

      <main className="main">
        {!isConnected ? (
          <ConnectView
            metaMask={metaMask}
            onConnect={() => connect({ connector: metaMask })}
            isPending={isPending}
            error={connectError}
          />
        ) : isWrongNetwork ? (
          <WrongNetworkView
            onSwitch={() => switchChain({ chainId: arcTestnet.id })}
            isSwitching={isSwitching}
          />
        ) : (
          <ConnectedView
            address={address}
            nativeBalance={nativeBalance}
            usdcBalance={usdcBalance}
          />
        )}
      </main>
    </div>
  )
}

function ConnectView({ metaMask, onConnect, isPending, error }) {
  return (
    <div className="card-center">
      <div className="connect-card">
        <div className="card-header">
          <div className="arc-icon">⬡</div>
          <h1>Connect to ArcFX</h1>
          <p className="subtitle">
            Instant USDC ↔ EURC swaps on Arc Network.<br />
            Sub-second settlement. $0.01 gas.
          </p>
        </div>

        <div className="network-info">
          <div className="network-row">
            <span className="label">Network</span>
            <span className="val">Arc Testnet</span>
          </div>
          <div className="network-row">
            <span className="label">Chain ID</span>
            <span className="val mono">5042002</span>
          </div>
          <div className="network-row">
            <span className="label">Gas token</span>
            <span className="val accent">USDC</span>
          </div>
        </div>

        <button
          className="connect-btn"
          onClick={onConnect}
          disabled={isPending}
        >
          {isPending ? (
            <span className="loading-row"><span className="spinner" /> Connecting...</span>
          ) : (
            <span>Connect MetaMask</span>
          )}
        </button>

        {error && (
          <div className="error-box">
            {error.message?.includes('No injected') || error.message?.includes('not found')
              ? 'MetaMask not found — install it first'
              : error.shortMessage || error.message}
          </div>
        )}

        <p className="hint">
          Arc Testnet will be added to MetaMask automatically
        </p>
      </div>
    </div>
  )
}

function WrongNetworkView({ onSwitch, isSwitching }) {
  return (
    <div className="card-center">
      <div className="connect-card">
        <div className="wrong-net-icon">⚠</div>
        <h1>Wrong network</h1>
        <p className="subtitle">
          Switch to Arc Testnet to use ArcFX
        </p>
        <button className="connect-btn" onClick={onSwitch} disabled={isSwitching}>
          {isSwitching
            ? <span className="loading-row"><span className="spinner" /> Switching...</span>
            : 'Switch to Arc Testnet'}
        </button>
        <div className="network-info" style={{ marginTop: '1.5rem' }}>
          <div className="network-row">
            <span className="label">Chain ID</span>
            <span className="val mono">5042002</span>
          </div>
          <div className="network-row">
            <span className="label">RPC</span>
            <span className="val mono" style={{ fontSize: '11px' }}>rpc.testnet.arc.network</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function ConnectedView({ address, nativeBalance, usdcBalance }) {
  const [copied, setCopied] = useState(false)

  function copy() {
    navigator.clipboard.writeText(address)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const usdc = parseFloat(usdcBalance?.formatted || 0).toFixed(2)
  const native = parseFloat(nativeBalance?.formatted || 0).toFixed(4)

  return (
    <div className="dashboard">
      <div className="dash-header">
        <h2>Wallet</h2>
        <div className="address-row">
          <span className="mono addr-full">{address}</span>
          <button className="copy-btn" onClick={copy}>
            {copied ? '✓ copied' : 'copy'}
          </button>
          <a
            className="explorer-link"
            href={`https://testnet.arcscan.app/address/${address}`}
            target="_blank"
            rel="noreferrer"
          >
            explorer ↗
          </a>
        </div>
      </div>

      <div className="balance-grid">
        <div className="balance-card">
          <div className="token-symbol usdc-sym">$</div>
          <div className="bal-info">
            <div className="bal-name">USDC</div>
            <div className="bal-chain">Arc Testnet · gas token</div>
          </div>
          <div className="bal-amount">
            <div className="bal-num">{usdc}</div>
            <div className="bal-usd">≈ ${usdc}</div>
          </div>
        </div>

        <div className="balance-card">
          <div className="token-symbol eurc-sym">€</div>
          <div className="bal-info">
            <div className="bal-name">Native</div>
            <div className="bal-chain">Arc Testnet</div>
          </div>
          <div className="bal-amount">
            <div className="bal-num">{native}</div>
            <div className="bal-usd">{nativeBalance?.symbol || '—'}</div>
          </div>
        </div>
      </div>

      <div className="action-grid">
        <a
          className="action-card"
          href="https://faucet.circle.com"
          target="_blank"
          rel="noreferrer"
        >
          <div className="action-icon">⬇</div>
          <div className="action-title">Get testnet USDC</div>
          <div className="action-desc">Circle faucet → paste your address</div>
        </a>

        <a
          className="action-card"
          href={`https://testnet.arcscan.app/address/${address}`}
          target="_blank"
          rel="noreferrer"
        >
          <div className="action-icon">⛓</div>
          <div className="action-title">View on ArcScan</div>
          <div className="action-desc">Transactions, tokens, history</div>
        </a>

        <div className="action-card coming">
          <div className="action-icon">⇄</div>
          <div className="action-title">Swap USDC ↔ EURC</div>
          <div className="action-desc coming-tag">Coming — deploy contract first</div>
        </div>
      </div>

      <div className="next-steps">
        <div className="step-title">Next steps</div>
        <div className="step-list">
          <div className="step done">
            <span className="step-dot done-dot" />
            <span>Connect MetaMask to Arc Testnet</span>
          </div>
          <div className="step">
            <span className="step-dot" />
            <span>Get testnet USDC from faucet</span>
          </div>
          <div className="step">
            <span className="step-dot" />
            <span>Deploy FXSwap.sol with Foundry</span>
          </div>
          <div className="step">
            <span className="step-dot" />
            <span>Plug contract address into swap UI</span>
          </div>
        </div>
      </div>
    </div>
  )
}
